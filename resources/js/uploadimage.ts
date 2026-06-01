export async function uploadImageToCloudinary(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "cvjnugpo"); // Unsigned preset name

  const response = await fetch(
    "https://api.cloudinary.com/v1_1/dvmxjzxqc/image/upload",
    {
      method: "POST",
      body: formData
    }
  );
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message ?? `Upload failed: ${response.status}`);
  }

  const data = await response.json();
  return data.secure_url; // This is the URL you save in Firestore
}