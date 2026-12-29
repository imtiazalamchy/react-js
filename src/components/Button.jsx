const Button = ({text, className}) => {
  return (
    <button className={`px-6 py-3.5 bg-[#1A2235] rounded-[10px] border border-[#243049] font-secondary font-semibold text-[16px] text-[#F1F5F9] ${className}`}>{text}</button>
  )
}

export default Button