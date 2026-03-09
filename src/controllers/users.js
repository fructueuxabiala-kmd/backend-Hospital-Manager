import USERS from "../data/users.json" with {type: "json"}

export const login = (req,res)=>{
    const {user} = req.body
        const currentUser = USERS.find(
        (us) => us.email == user.email && us.password == user.password,
      )
      if (!currentUser) {
       return res
            .status(404)
            .json({message: "Vous n'avez pas de copmpte, inscrivez vous", isUser:false})
      }
      
      return res
            .status(200)
            .json({
                isUser:true,
                currentUser
            })



}