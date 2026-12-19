window.addEventListener("load", () => {
	const toggle = document.getElementById("light-dark-mode-toggle");
	const body = document.body;
	const main = document.querySelector("main");
	const rootStyles = getComputedStyle(document.documentElement);
	const darkBlue = rootStyles.getPropertyValue("--dark-blue").trim();
	const superWhite = rootStyles.getPropertyValue("--super-white").trim();
	const lightBodyBackground = getComputedStyle(body).backgroundColor;
	const lightMainBackground = getComputedStyle(main).backgroundColor;
	let isDark = false;

	body.style.transition = "background-color 250ms ease";
	main.style.transition = "background-color 250ms ease";

	toggle?.addEventListener("click", () => {
		isDark = !isDark;
		body.classList.toggle("dark-mode", isDark);
		main.classList.toggle("dark-mode", isDark);
		main.style.backgroundColor = isDark
			? darkBlue
			: lightMainBackground;
		body.style.backgroundColor = isDark
			? darkBlue
			: lightBodyBackground;
	});
});

function revealMainContent() {
	ScrollReveal().reveal(".main-content", {
		delay: 250,
		duration: 500,
		origin: "left",
		easing: "ease-in-out",
		scale: 1,
		reset: false,
	});
}
window.addEventListener("load", revealMainContent);
