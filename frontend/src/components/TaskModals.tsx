import React from "react";

interface Props{
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const TaskModals = ({open, onClose, children }: Props)=>{
    return(
        <>
            <div onClick={onClose} className={`fixed inset-0 z-10 flex items-center justify-center transition-colors ${open ? "visible bg-black/50" : "invisible"}`}>
                <div onClick={(e) => e.stopPropagation()} className={`relative rounded-xl bg-white p-6 shadow transition-all ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}`}>
                    <button onClick={onClose} className="absolute top-2 right-2 rounded-lg p-1 text-gray-400 hover:text-gray-500">X</button>
                    {children}
                </div>
            </div>
        </>
    );
};
export default TaskModals;