    'use client';
    import {useState} from "react";
    import classes from "./page.module.css";

    export default function ContactForm(){
        const [isSubmitting,setIsSubmitting] = useState(false);
        const [isSubmitted,setIsSubmitted] = useState(false);

        async function handleSubmit(e){
            e.preventDefault();

            setIsSubmitting(true);

            const formData = new FormData(e.target);

            const data = {
                name:formData.get("name"),
                email:formData.get("email"),
                subject:formData.get("subject"),
                summary:formData.get("summary"),
            };

            setTimeout(async ()=>{
                try{
                const res = await fetch("/api/contact",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                    },
                    body:JSON.stringify(data),
                });
                if(res.ok){
                    setIsSubmitted(true);
                    e.target.reset();
                }else{
                    alert("Something went wrong..please try again!");
                }
                const result = await res.json();
                console.log(result);
            }catch(error){
                console.log("Error:",error);
                alert(error.message);
            }finally{
                setIsSubmitting(false);
            }
            },2000)
        }

        if(isSubmitted){
            return(
                <div className={classes.successBox}>
                    <h2>Message sent successfully!</h2>
                    <p>Thank you for helping me improve!</p>
                </div>
            )
        }

        return(
            <form onSubmit={handleSubmit}>
                <div className={classes.formGroup}>
                <label className={classes.formLabel}>Name</label>
                <input className={classes.formInput} type="text" name="name" placeholder="Name" required/>
                <label className={classes.formLabel}>Email</label>
                <input className={classes.formInput} type="email" name="email" placeholder="example@gmail.com" required/>
                <label className={classes.formLabel}>Subject</label>
                <input className={classes.formInput} type="text" name="subject" placeholder="Subject" required/>
                <label className={classes.formLabel}>Subject</label>
                <textarea className={classes.formTextarea} name="summary" placeholder="Comment" required/>
                <button 
                type="submit" 
                className={classes.btnSend}
                disabled={isSubmitting}
                >
                {isSubmitting?"Sending Message...":"Send Message"}
                </button>
                </div>
            </form>
        )
    }