import { NextRequest, NextResponse } from 'next/server'

const REPLICATE_API = 'https://api.replicate.com/v1/models/levihsu/ootdiffusion/predictions'

const CATEGORY_MAP: Record<string, string> = {
  'Upper body': 'Upper body',
  'Lower body': 'Lower body',
  'Dresses': 'Dresses',
  Tops: 'Upper body',
  Outerwear: 'Upper body',
  Knitwear: 'Upper body',
  Accessories: 'Upper body',
  Trousers: 'Lower body',
  Footwear: 'Lower body',
}

export async function POST(req: NextRequest) {
  const { personImageUrl, garmentImageUrl, category } = await req.json()

  if (!personImageUrl || !garmentImageUrl) {
    return NextResponse.json({ error: 'personImageUrl and garmentImageUrl are required' }, { status: 400 })
  }

  const garmtype = CATEGORY_MAP[category] ?? 'Upper body'

  const res = await fetch(REPLICATE_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.REPLICATE_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      input: {
        humanpic: personImageUrl,
        garmpic: garmentImageUrl,
        garmtype,
        n_steps: 20,
        n_samples: 1,
        image_scale: 2.0,
      },
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    return NextResponse.json({ error: text }, { status: res.status })
  }

  const prediction = await res.json()
  return NextResponse.json({ id: prediction.id, status: prediction.status })
}
