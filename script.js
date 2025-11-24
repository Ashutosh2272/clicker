const body = document.querySelector('body');
const words = ["👋", "😊", "😲", "🎉", "🥳", "😅", "🤯", "👍", "😎", "💥", "🙌", "🤟", "⭐", "🚀", "🔥", "😍", "🎊", "hi", "hello", "wow!", "yeah!", "yay!", "oops!", "woah!", "nice!", "cool!", "awesome!", "hey!", "yo!", "great!", "super!", "boom!"];

body.addEventListener('click', (e) => {
    console.log(e.clientX, e.clientY);

    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');
    circleElement.textContent = words[Math.floor(Math.random() * 32)];

    const color = ["red", "yellow", "pink", "blue", "green", "purple", "orange", "cyan", "magenta", "teal", "lavender", "violet", "crimson", "gold", "salmon", "hotpink", "skyblue", "limegreen", "orchid", "coral"];
    circleElement.style.backgroundColor = color[Math.floor(Math.random() * 21)];

    circleElement.style.top = `${e.clientY - 25}px`;
    circleElement.style.left = `${e.clientX - 25}px`;


    body.append(circleElement);
    console.log(body);

    setTimeout(() => {
        circleElement.remove();
    }, 5000);

})