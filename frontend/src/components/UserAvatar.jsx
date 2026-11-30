function UserAvatar ({imgUrl}) {
    return(
         <div>
            <img className="w-15 h-15 object-cover rounded-b-full p-0"  src={imgUrl} alt="avatar" />
        </div>
    )
}

export default UserAvatar;