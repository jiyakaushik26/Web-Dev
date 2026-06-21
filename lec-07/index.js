
 async function getData() {
            const res = await fetch("https://hayes-bands-ham-configured.trycloudflare.com/data");
            const data = await res.json();

            document.getElementById("container").innerHTML =
                data.map(item => `
                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.email}</p>
                    </div>
                `).join("");
        }

        getData();