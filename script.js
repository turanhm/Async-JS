const tableBody = document.querySelector("#suppliersTable tbody");

// Fetch data
fetch("https://northwind.vercel.app/api/suppliers")
  .then(response => response.json())
  .then(data => {
    data.forEach(supplier => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${supplier.id}</td>
        <td>${supplier.companyName}</td>
        <td>${supplier.contactName}</td>
        <td>${supplier.contactTitle}</td>
        <td><button class="deleteBtn">Delete</button></td>
      `;
      row.querySelector(".deleteBtn").addEventListener("click", () => {
        row.remove();
      });
      tableBody.appendChild(row);
    });
  })
  .catch(err => console.error(err));
