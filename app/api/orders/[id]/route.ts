import { NextRequest, NextResponse } from 'next/server'
import { getOrder, updateOrderStatus, deleteOrder, initDB } from '@/lib/db'
import { sendOrderConfirmationEmail } from '@/lib/email'

let dbInitialized = false
const initPromise = initDB().then(() => {
  dbInitialized = true
})

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const { id } = await params
    const order = await getOrder(parseInt(id))
    
    if (!order) {
      return NextResponse.json(
        { error: 'Sipariş bulunamadı' },
        { status: 404 }
      )
    }

    return NextResponse.json({ order })
  } catch (error) {
    console.error('Sipariş getirme hatası:', error)
    return NextResponse.json(
      { error: 'Sipariş getirilirken bir hata oluştu' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const { id } = await params
    const body = await request.json()
    const { status } = body

    if (!['pending', 'approved', 'rejected', 'completed'].includes(status)) {
      return NextResponse.json(
        { error: 'Geçersiz durum' },
        { status: 400 }
      )
    }

    const order = await getOrder(parseInt(id))
    
    if (!order) {
      return NextResponse.json(
        { error: 'Sipariş bulunamadı' },
        { status: 404 }
      )
    }

    await updateOrderStatus(parseInt(id), status)

    // Send email notification
    if (status !== 'pending') {
      try {
        await sendOrderConfirmationEmail(order.email, order.id, status)
      } catch (error) {
        console.error('E-posta gönderme hatası:', error)
        // Don't fail the request if email fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Sipariş durumu güncellendi',
    })
  } catch (error) {
    console.error('Sipariş güncelleme hatası:', error)
    return NextResponse.json(
      { error: 'Sipariş güncellenirken bir hata oluştu' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const { id } = await params
    const order = await getOrder(parseInt(id))
    
    if (!order) {
      return NextResponse.json(
        { error: 'Sipariş bulunamadı' },
        { status: 404 }
      )
    }

    await deleteOrder(parseInt(id))

    return NextResponse.json({
      success: true,
      message: 'Sipariş başarıyla silindi',
    })
  } catch (error) {
    console.error('Sipariş silme hatası:', error)
    return NextResponse.json(
      { error: 'Sipariş silinirken bir hata oluştu' },
      { status: 500 }
    )
  }
}

