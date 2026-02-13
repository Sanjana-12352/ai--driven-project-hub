import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DashboardLayout from '../../../../components/DashboardLayout'
import UploadBookForm from '../../../../components/UploadBookForm'

export default async function UploadBookPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }
  
  const user = await currentUser()
  
  const userData = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.emailAddresses?.[0]?.emailAddress,
    imageUrl: user.imageUrl
  }
  
  return (
    <DashboardLayout user={userData}>
      <UploadBookForm />
    </DashboardLayout>
  )
}