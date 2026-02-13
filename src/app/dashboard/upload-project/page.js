import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DashboardLayout from '../../../../components/DashboardLayout'
import UploadProjectForm from '../../../../components/UploadProjectForm'

export default async function UploadProjectPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }
  
  const user = await currentUser()
  
  // Extract only plain data from user object
  const userData = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.emailAddresses?.[0]?.emailAddress,
    imageUrl: user.imageUrl
  }
  
  return (
    <DashboardLayout user={userData}>
      <UploadProjectForm />
    </DashboardLayout>
  )
}