// 'use server';

//  // saved api url


// export async function signIn(data:{email:string, password:string}){
//     try {
//         const res = await fetch(`${process.env.NEXT_BASE_URL}/auth/signin`,{
//             method:"post",
//             body:JSON.stringify(data),
//             headers:{
//                 'content-type':'application/json' 
//             }
//         })

//         const payload = await res.json();
        
//         if(!res.ok) 
//             throw new Error('incorrect email or password', payload.message); 
        

//         // else{
//         //     const myCookie = await cookies();
//         //     myCookie.set('token', payload.token, { 
//         //         httpOnly: true,
//         //         secure: true,
//         //         maxAge: 60 * 60 * 24  , // 1 day
//         //         expires: new Date('06/11/2026'), // 1 day - another solution to set the cookie expiration date
//         //     });
//         // }
//         // console.log(payload);
//         return res.ok;
//     } catch (error) {
//         throw ((error as Error).message)
//     }
// }