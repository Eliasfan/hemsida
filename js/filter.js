const buttons = document.querySelectorAll(".categories button");
const posts = document.querySelectorAll(".post");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        posts.forEach(post => {
            if (filter === "all" || post.dataset.category === filter) {
                post.hidden = false;
            } else {
                post.hidden = true;
            }
        });

    });
});