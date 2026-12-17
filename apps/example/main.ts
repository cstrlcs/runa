import data from "./data.json";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <button type="button" onclick="loadCMS()">Edit page</button>

  <h1 data-cms="title">${data.title}</h1>
  <p data-cms="lead">${data.lead}</p>
  <p data-cms="body">${data.body}</p>

  <ul data-cms="tags" data-cms-array>
    ${data.tags
      .map((tag, index) => `<li><span>${index + 1}. </span><span data-cms-item>${tag}</span></li>`)
      .join("")}
  </ul>

  <p data-cms="author.name">${data.author.name}</p>
  <p data-cms="author.bio">${data.author.bio}</p>
`;
