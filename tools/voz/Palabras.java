import es.marcadordeporte.app.VoiceWords;
import java.io.*; import java.nio.*; import java.nio.file.Files; import java.util.*; import java.util.stream.*;
import org.json.*; import org.vosk.*;
/** Compara palabras candidatas para el reloj: cada grupo se prueba con su propia lista de palabras. */
public class Palabras {
    public static void main(String[] a) throws Exception {
        String[][] sets = {{"reloj"},{"tiempo"},{"stop","sigue"},{"crono"},{"cronómetro"},{"parar","seguir"},{"arranca","detener"},{"tiempo","stop"},{"arranca","stop"}};
        sets = new String[][]{sets[Integer.parseInt(a[2])]};
        Map<String,int[]> r = new TreeMap<>(); // dichas, oídas>=0.9, oídas>=0.6, falsas>=0.9, falsas>=0.6
        File[] wavs = new File(a[1]).listFiles((d, n) -> n.endsWith(".wav"));
        List<Object[]> jobs = new ArrayList<>();
        for (String[] s : sets) for (File f : wavs) jobs.add(new Object[]{s, f});
        try (Model model = new Model(a[0])) {
            jobs.parallelStream().forEach(j -> { try { one(model, (String[]) j[0], (File) j[1], r); } catch (Exception e) { throw new RuntimeException(e); } });
        }
        System.out.println("| Cond : grupo : palabra | dichas | >=0.9 | >=0.6 | falsas 0.9 | falsas 0.6");
        r.forEach((k, v) -> System.out.println("| " + k + " | " + Arrays.stream(v).mapToObj(String::valueOf).collect(Collectors.joining(" | "))));
    }
    static void one(Model model, String[] set, File f, Map<String,int[]> out) throws Exception {
        JSONArray g = new JSONArray();
        for (Object o : new JSONArray(VoiceWords.grammar())) if (!o.equals("reloj")) g.put(o);
        for (String s : set) g.put(s);
        List<String> mine = Arrays.asList(set);
        String cond = f.getName().split("__")[0].replaceAll("-\\d+k", "");
        List<String[]> marks = new ArrayList<>();
        for (String l : Files.readAllLines(new File(f.getPath().replace(".wav", ".txt")).toPath())) if (!l.isEmpty()) marks.add(l.split("\t"));
        String base = cond + " : " + String.join("/", set) + " : ";
        for (String[] m : marks) if (mine.contains(m[2])) add(out, base + m[2], 0);
        try (Recognizer rec = new Recognizer(model, VoiceWords.RATE, g.toString()); FileInputStream in = new FileInputStream(f)) {
            rec.setWords(true); VoiceWords w = new VoiceWords(); in.skipNBytes(44);
            byte[] b = new byte[3200]; short[] pcm = new short[1600]; double t = 0;
            for (int n; (n = in.readNBytes(b, 0, b.length)) > 0; ) {
                t += n / 2 / 16000.0;
                ByteBuffer.wrap(b).order(ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(pcm);
                w.hear(pcm, n / 2);
                if (!rec.acceptWaveForm(b, n)) continue;
                JSONArray ws = new JSONObject(rec.getResult()).optJSONArray("result");
                if (ws == null || ws.length() != 1 || w.overNoise() < 7) continue;
                String said = ws.getJSONObject(0).getString("word"); double c = ws.getJSONObject(0).getDouble("conf");
                if (!mine.contains(said) || c < 0.6) continue;
                String[] hit = null; for (String[] m : marks) if (Double.parseDouble(m[0]) < t) hit = m;
                boolean ok = hit != null && hit[2].equals(said);
                if (!ok) System.out.println("FALSA " + base + said + " en «" + (hit == null ? "" : hit[3]) + "» " + c);
                add(out, base + said, ok ? 2 : 4); if (c >= 0.9) add(out, base + said, ok ? 1 : 3);
            }
        }
    }
    static void add(Map<String,int[]> m, String k, int i) { synchronized (m) { m.computeIfAbsent(k, x -> new int[5])[i]++; } }
}
