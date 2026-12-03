import { NextRequest, NextResponse } from "next/server";



export async function GET(req: NextRequest) {

    const res = await fetch(`${process.env.NEXT_BASE_URL}/brands`)

    const payload = await res.json();
    return NextResponse.json({
        brands:payload
    })
}
