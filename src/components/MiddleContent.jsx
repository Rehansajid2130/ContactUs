import React from "react";
import "./MiddleContent.css";
import Button from "./Button.jsx";
import { MdOutlineMessage } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { MdOutlineMailOutline } from "react-icons/md";
import img from "../assets/contact_img.svg"


const MiddleContent = () => {
  return (
    <div className="Middle_container">
      <div className="upper_content">
        <h1>CONTACT US</h1>
        <p>
          LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN
          REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
          EMAIL, OR SOCIAL MEDIA.
        </p>
      </div>
      <div className="lower_content">
        <div className="left_content">
          <div className="upper_btn">
            <div className="Primary_btn">
              <Button
                text="VIA SUPPORT CHAT"
                isoutline={false}
                icon={<MdOutlineMessage size={25} />}
              />
              <Button
                text="VIA CALL"
                isoutline={false}
                icon={<FaPhone size={20} />}
              />
            </div>
            <div className="Secondary_btn">
              <Button
                text="VIA EMAIL FORM"
                isoutline={true}
                icon={<MdOutlineMailOutline size={20} />}
              />
            </div>
          </div>


          <div className="input_field">
            <label className="Text_setting">Name</label>
            <input type="text"
            className="input_setting" />
            <label className="Text_setting">E-Mail</label>
            <input type="Email"
            className="input_setting" />
            <label className="Text_setting">Text</label>
            <textarea rows={5} className="text_"> </textarea>
          </div>
          <div className="sub_btn">
           <Button  text="Submit" />
          </div>
        </div>
        <div className="right_content">
            <img src={img} alt="" 
            className="img_setting"
            />
        </div>
      </div>
    </div>
  );
};

export default MiddleContent;
