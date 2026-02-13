import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DashboardLayout from '../../../components/DashboardLayout'
import DashboardContent from '../../../components/DashboardContent'

export default async function DashboardPage() {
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
      <DashboardContent user={userData} />
    </DashboardLayout>
  )
}