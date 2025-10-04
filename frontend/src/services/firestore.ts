export async function submitComplaint(data: {
  userId: string
  title: string
  description: string
  department: string
  location: { latitude: number; longitude: number }
  imageFile?: File
}) {
  // TODO: Replace with Firestore logic
  // This is a stub for development
  return Promise.resolve({ success: true })
}