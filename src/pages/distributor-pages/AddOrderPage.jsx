import AddOrder from '@/features/distributor/distributor-order-management/add-order'
import Sidebar from '@/layout/sidebar-layout/Sidebar'
import React from 'react'

function AddOrderPage() {
  return (
    <div>
      <Sidebar>
        <AddOrder/>
      </Sidebar>
    </div>
  )
}

export default AddOrderPage
