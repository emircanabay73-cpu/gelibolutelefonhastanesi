import { NextRequest, NextResponse } from 'next/server'
import { createOrder, initDB } from '@/lib/db'
import { sendKargoNotificationEmail, sendNewOrderNotificationEmail } from '@/lib/email'

// Initialize database on first request
let dbInitialized = false
const initPromise = initDB().then(() => {
  dbInitialized = true
})

export async function POST(request: NextRequest) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const body = await request.json()
    const { name, email, phone, device, problem, address } = body

    if (!name || !email || !phone || !device || !problem) {
      return NextResponse.json(
        { error: 'Tüm zorunlu alanları doldurun' },
        { status: 400 }
      )
    }

    const orderId = await createOrder({
      name,
      email,
      phone,
      device,
      problem,
      address,
    })

    // Send new order notification email to admin
    try {
      await sendNewOrderNotificationEmail(orderId, {
        name,
        email,
        phone,
        device,
        problem,
        address,
      })
      console.log('Yeni sipariş bildirimi e-postası gönderildi')
    } catch (error: any) {
      console.error('Yeni sipariş bildirimi gönderilemedi:', error)
      console.error('Hata mesajı:', error.message)
      // Don't fail the request if email fails, but log the error
    }

    // If address is provided, send kargo notification
    if (address && address.trim() !== '') {
      try {
        await sendKargoNotificationEmail(orderId, name)
      } catch (error) {
        console.error('Kargo bildirimi gönderilemedi:', error)
        // Don't fail the request if email fails
      }
    }

    return NextResponse.json({
      success: true,
      orderId,
      message: 'Sipariş başarıyla oluşturuldu',
    }, { status: 200 })
  } catch (error: any) {
    console.error('Sipariş oluşturma hatası:', error)
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Sipariş oluşturulurken bir hata oluştu' 
      },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const { getOrders } = await import('@/lib/db')
    const orders = await getOrders()

    return NextResponse.json({ orders })
  } catch (error) {
    console.error('Siparişleri getirme hatası:', error)
    return NextResponse.json(
      { error: 'Siparişler getirilirken bir hata oluştu' },
      { status: 500 }
    )
  }
}

