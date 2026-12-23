window.embed = new URL(location.href).searchParams.has("embed");
if (window.embed) {
    document.body.classList.add("embed");
}
