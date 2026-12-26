window.embed = new URL(location.href).searchParams.has("embed");
if (window.embed) {
    document.body.classList.add("embed");

	document.addEventListener("DOMContentLoaded", function() {
		window.editor.layout({ width: window.innerWidth, height: window.innerHeight });
	});
}
