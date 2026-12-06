.pragma library

// The [input] section for the cava configs this plugin writes.
//
// "auto" (or empty) writes nothing at all, so cava keeps its own default and
// the generated config stays exactly what it was before this setting existed.
// Otherwise cava reads from the chosen audio output via the PulseAudio input
// (cava builds are often compiled without the PipeWire input).
//
// `source` is a PipeWire node name such as "cava_sink". If another output
// needs "<name>.monitor" instead of the plain name, change it here, once.
function section(source) {
    const s = String(source || "auto").trim();
    // First line records what the plugin saw when it wrote this file.
    const note = "# current cavaSource=" + (s || "auto") + "\n";
    if (s === "" || s === "auto" || /[\r\n\[\]]/.test(s))
        return note;
    return note + "[input]\nmethod=pulse\nsource=" + s + "\n\n";
}
