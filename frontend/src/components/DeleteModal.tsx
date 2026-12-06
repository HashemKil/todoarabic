import React from "react";
interface DeleteModalProps{
    open:boolean;
    onClose: ()=> void;
    children: React.ReactNode;
}

const DeleteModal = ({open, onClose, children} : DeleteModalProps) => {
    return(
         <>
            <div onClick={onClose} className={`fixed  inset-0 flex justify-center items-center transition-colors ${open ? "visible bg-black/50" : "invisible"}`}>
                 <div onClick ={(e) => e.stopPropagation()}className={`bg-white rounded-xl shadow p-6 transition-all ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}`}>
                <button onClick = {onClose} className=" relative absolute top-2 right-2 p-1 rounded-lg  z-10 text-gray-400 bg-white hover:text-gray-500"> X</button>
                {children}
                </div>
            </div>
         </>
    );
}
export default DeleteModal;