import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import Button from "../components/Button"
import { Link, Links } from "react-router";

const Header = () => {
  return (
    <div className="bg-[#0A0F1C] py-6 border-b border-[#243049]">
        <Container>
            <Flex className={"justify-between"}>
                <div>
                    <Links to={"/"}><Image imgSrc={logo}/></Links>
                </div>
                <div>
                    <ul className="font-secondary font-normal text-[16px] text-[#94A3B8]">
                        <Flex className={"gap-x-8"}>
                            <li className="hover:text-white"><Link to={"/"}>Home</Link></li>
                            <li className="hover:text-white"><Link to={"/about"}>About</Link></li>
                            <li className="hover:text-white"><Link to={"/about"}>Skills</Link></li>
                            <li className="hover:text-white"><Link to={"/about"}>Projects</Link></li>
                            <li className="hover:text-white"><Link to={"/about"}>Experience</Link></li>
                            <li className="hover:text-white"><Link to={"/about"}>Contact</Link></li>
                        </Flex>
                    </ul>
                </div>
                <div className="">
                    <Button text={"Download CV"}/>
                </div>
            </Flex>
        </Container>
    </div>
  )
}

export default Header


