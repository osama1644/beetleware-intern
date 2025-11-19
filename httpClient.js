export async function postData(url, data) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      throw new Error("erro fetching");
    }
    return res.json();
  } catch (erro) {
    console.log(erro);
  }
}

export async function deleteData(url) {
  try {
    const res = await fetch(url, { method: "DELETE" });
    if (!res.ok) {
      throw new Error("Error deleting data");
    }
    return res.json();
  } catch (error) {
    console.log(error);
  }
}

export async function updateData(url, data) {
  try {
    const res = await fetch(url, {
      method: "PUT", // 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      console.log("Error status:", res.status);
      throw new Error("Error updating data");
    }
    return res.json();
  } catch (error) {
    console.log("Update failed:", error);
    return null; 
  }
}
