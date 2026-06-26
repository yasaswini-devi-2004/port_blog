import ContactForm from "./ContactForm";
import classes from "./page.module.css";

export default function Contact(){
    return(
        <section className={classes.section}>
            <div className={classes.container}>
        <div className={classes.contactLayout}>
        <h2>Get in Touch</h2>
        </div>
        <ContactForm />
    </div>
    </section>
    );
}