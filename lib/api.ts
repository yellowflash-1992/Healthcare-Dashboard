export async function getPatients() {
  const url = "https://fedskillstest.coalitiontechnologies.workers.dev/patients";
  // Use a Node-compatible base64 encoder and add a short timeout so
  // a slow/unreachable API doesn't block server rendering indefinitely.
  const auth = "Basic " + Buffer.from("coalition:skills-test").toString("base64");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000); // 3s timeout

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: auth,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`API error: ${response.status}`);
      return [];
    }

    const data = await response.json();

    // Map the API fields to your UI fields
    return data.map((p: any) => ({
      id: p.id || "1",
      name: p.name,
      age: p.age,
      gender: p.gender,
      bloodType: p.blood_type,
      phone: p.phone_number,
      dob: p.date_of_birth,
      emergencyContact: p.emergency_contact,
      insuranceProvider: p.insurance_type,
      profilePicture: p.profile_picture,
    }));
  } catch (err: any) {
    if (err.name === "AbortError") {
      console.error("getPatients: request timed out");
    } else {
      console.error("getPatients error:", err);
    }
    return [];
  } finally {
    clearTimeout(timeout);
  }
}