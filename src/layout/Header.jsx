import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import Button from "../components/Button"
import { MdFileDownload } from "react-icons/md";

const Header = () => {
  return (
    <div className="bg-[#0A0F1C] py-6">
        <Container>
            <Flex className={"justify-between"}>
                <div>
                    <Image imgSrc={logo}/>
                </div>
                <div>
                    <ul className="font-secondary font-normal text-[16px] text-[#94A3B8]">
                        <Flex className={"gap-x-8"}>
                            <li>Home</li>
                            <li>About</li>
                            <li>Skills</li>
                            <li>Projects</li>
                            <li>Experience</li>
                            <li>Contact</li>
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


