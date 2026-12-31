import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div className="bg-[#0A0F1C] py-6 border-t border-[#243049]">
        <Container>
            <Flex className={"justify-between"}>
                <div className="">
                    <Image imgSrc={logo}/>
                </div>
                <div className="">
                    <h6 className="font-secondary font-normal text-[14px] text-[#94A3B8]">© 2026 Al-Amin. Built with React, Node.js & lots of ☕</h6>
                </div>
                <div className="">
                    <ul className="font-secondary font-normal text-[14px] text-[#94A3B8]">
                        <Flex className={"gap-x-7"}>
                            <li className="hover:text-white"><Link to={"https://github.com/imtiazalamchy"}>GitHub</Link></li>
                            <li className="hover:text-white"><Link to={"https://www.linkedin.com/in/imtiaz-a-416202430/"}>LinkedIn</Link></li>
                            <li className="hover:text-white"><Link to={"https://www.behance.net/imtiaz_alam"}>Behance</Link></li>
                            <li className="hover:text-white"><Link to={"https://dribbble.com/Imtiaz_alam"}>Dribble</Link></li>
                        </Flex>
                    </ul>
                </div>
            </Flex>
        </Container>
    </div>
  )
}

export default Footer




