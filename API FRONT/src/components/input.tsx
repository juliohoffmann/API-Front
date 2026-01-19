import { useId, type InputHTMLAttributes } from "react";



interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    fullWidth?: boolean;
    icon?: React.ReactNode;
    label?: string;
    error?: string;
    id?: string;
}

const Input = ({ icon, fullWidth, error, label, className, id, ...rest }: InputProps) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    return (
       
       <div className={` mb-4 ${fullWidth ? 'w-full' : ''}`}>
            {label && (<label htmlFor={inputId} className="block text-sm font-medium text-gray-50 mb-2">
                {label}
            </label>)}
            <div className="relative">
                {icon && (
                    <div className="absolute bottom-0 top-5 left-0 flex items-center pl-0 cursor-pointer text-gray-400">
                        {icon}
                    </div>

                )}
            </div>

             <input
          id={inputId}
          className={`block w-full rounded-xl border ${
            error ? "border-red-500" : "border-gray-700"
          }
             bg-gray-800 py-3 px-4 text-gray-50 text-sm
             transition-all focus:outline-none focus:ring-2
              ${
               error
                 ? "focus:border-red-500 focus:ring-red-500/2"
                 : "focus:border-primary-500 focus:ring-primary-500/2"
             } 
             ${icon ? "pl-10" : ""}
             ${className}
             `}
          {...rest}
          
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        </div>
    );
};

export default Input