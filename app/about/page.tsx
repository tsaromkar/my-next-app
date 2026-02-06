import { CustomButton } from "../_components/CustomButton/CustomButton"
import { redirect } from "next/navigation";

const About = () => {

    setTimeout(() => {
        redirect("/contact");
    }, 3000);

    return (
        <div>
            About<br />
            <CustomButton path="/contact">Contact</CustomButton>
        </div>

    )
}

export default About