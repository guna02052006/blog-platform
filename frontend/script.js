const postsContainer = document.getElementById("posts");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

posts.forEach((post, index) => {

    const div = document.createElement("div");

    div.className = "post";

    div.innerHTML = `

        <h2>${post.title}</h2>

        <p>${post.content}</p>

        <button onclick="editPost(${index})">

            Edit

        </button>

        <button onclick="deletePost(${index})">

            Delete

        </button>

        <div class="comment-section">

            <input type="text" id="comment-${index}" placeholder="Write comment">

            <button onclick="addComment(${index})">

                Add Comment

            </button>

            <div id="comments-${index}"></div>

        </div>

    `;

    postsContainer.appendChild(div);

});

function deletePost(index) {

    posts.splice(index, 1);

    localStorage.setItem("posts", JSON.stringify(posts));

    location.reload();

}

function editPost(index) {

    const newTitle = prompt("Edit Title");

    const newContent = prompt("Edit Content");

    if(newTitle && newContent) {

        posts[index].title = newTitle;

        posts[index].content = newContent;

        localStorage.setItem("posts", JSON.stringify(posts));

        location.reload();

    }

}

function addComment(index) {

    const commentInput = document.getElementById(`comment-${index}`);

    const commentText = commentInput.value;

    const commentsDiv = document.getElementById(`comments-${index}`);

    const comment = document.createElement("div");

    comment.className = "comment";

    comment.innerText = commentText;

    commentsDiv.appendChild(comment);

    commentInput.value = "";

}