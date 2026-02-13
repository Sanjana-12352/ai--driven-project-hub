import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DashboardLayout from '../../../../components/DashboardLayout'
import TrendingDashboard from '../../../../components/TrendingDashboard'

export default async function TrendingPage() {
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
      <TrendingDashboard />
    </DashboardLayout>
  )
}