import { IconCheck } from "@tabler/icons-react";

export default function Checkbox(props) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="hidden peer" {...props} />
      <span className="w-[25px] h-[25px] flex items-center justify-center rounded-md border 
                       border-(--color-primary-gray)
                       active:border-[--color-secondary-gray]
                       active:shadow-[0_0_0_4px_var(--color-primary-gray)]
                       peer-checked:hover:bg-(--color-primary-blue)
                       peer-checked:hover:border-(--color-primary-blue)
                       peer-checked:bg-(--color-secondary-blue)
                       peer-checked:border-(--color-secondary-blue) 
                       transition-all group">
        <IconCheck className="w-6 h-6 text-white group-active:text-(--color-deep-gray)" />
      </span>
    </label>
  )
}
