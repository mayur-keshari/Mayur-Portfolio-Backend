const Contact_Model = require("../Model/Contact_Details.js");
const transporter = require("../Config/nodemailer.js")
const {SENDER_EMAIL_TEMPLATE,OWNER_EMAIL_TEMPLATE} = require("../Config/emailTemplate.js")

const SUBMIT_DETAILS = async (req,res)=>{
try {
    const {name, email, Contact, Message} = req.body;
    
    const newQuery = new Contact_Model({
        name:name,
        email:email,
        Contact:Contact,
        Message:Message,
    });

    await newQuery.save();
    console.log(newQuery);

    const timestamp = new Date().toLocaleString("en-IN",{timeZone:"Asia/kolkata"});

    //Mail to owner (Admin)
    const adminMailOptions = {
      from: process.env.SMTP_SENDER_MAIL,
      to: process.env.SMTP_SENDER_MAIL,
      subject: `New portfolio inquiry from ${name}`,
      html: OWNER_EMAIL_TEMPLATE
        .replace("{{name}}", name)
        .replace("{{email}}", email)
        .replace("{{phone}}", Contact)
        .replace("{{message}}", Message)
        .replace("{{timestamp}}", timestamp),
      replyTo:email,
    }; 
   
    await transporter.sendMail(adminMailOptions);

    //Mail to Sender
    const senderMailOptions = {
      from: process.env.SMTP_SENDER_MAIL,
      to: email,
      subject: `Thanks ${name}, Mayur received your message`,
      html: SENDER_EMAIL_TEMPLATE.replace("{{name}}",name),
    };

    await transporter.sendMail(senderMailOptions);

    res.json({success:true, Message:"Query submitted and emails sent ✅"})
} catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, error: "Something went wrong" });
}
}

module.exports = {SUBMIT_DETAILS}
