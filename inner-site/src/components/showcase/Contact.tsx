import React, { useEffect, useState } from 'react';
import colors from '../../constants/colors';

export interface ContactProps {}

const validateEmail = (email: string) => {
    const re =
        // eslint-disable-next-line no-useless-escape
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
};

const Contact: React.FC<ContactProps> = () => {
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [isFormValid, setIsFormValid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formMessage, setFormMessage] = useState('');
    const [formMessageColor, setFormMessageColor] = useState('');

    useEffect(() => {
        setIsFormValid(validateEmail(email) && name.length > 0 && message.length > 0);
    }, [email, name, message]);

    function submitForm() {
        if (!isFormValid) {
            setFormMessage('Form unable to validate, please try again.');
            setFormMessageColor('red');
            return;
        }
        setIsLoading(true);
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'Not provided'}\n\n${message}`
        );
        window.location.href = `mailto:minhaajuddin45747@gmail.com?subject=${subject}&body=${body}`;
        setFormMessage('Your email app should open with the message ready to send.');
        setFormMessageColor(colors.blue);
        setIsLoading(false);
    }

    useEffect(() => {
        if (formMessage.length > 0) {
            const timeout = setTimeout(() => {
                setFormMessage('');
                setFormMessageColor('');
            }, 4000);
            return () => clearTimeout(timeout);
        }
    }, [formMessage]);

    return (
        <div className="site-page-content">
            <div style={styles.header}>
                <h1>Contact</h1>
                <div style={styles.socials} />
            </div>
            <div className="text-block">
                <p>
                    Feel free to reach out. You can contact me by email or
                    phone, or use the form below to prepare an email.
                </p>
                <br />
                <p>
                    <b>Email: </b>
                    <a href="mailto:minhaajuddin45747@gmail.com">
                        minhaajuddin45747@gmail.com
                    </a>
                </p>
                <p>
                    <b>Phone: </b>
                    <a href="tel:01352360021">01352360021</a>
                </p>

                <div style={styles.form}>
                    <label>
                        <p>
                            {!name && <span style={styles.star}>*</span>}
                            <b>Your name:</b>
                        </p>
                    </label>
                    <input
                        style={styles.formItem}
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <label>
                        <p>
                            {!validateEmail(email) && <span style={styles.star}>*</span>}
                            <b>Email:</b>
                        </p>
                    </label>
                    <input
                        style={styles.formItem}
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label>
                        <p><b>Company (optional):</b></p>
                    </label>
                    <input
                        style={styles.formItem}
                        type="text"
                        name="company"
                        placeholder="Company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                    />
                    <label>
                        <p>
                            {!message && <span style={styles.star}>*</span>}
                            <b>Message:</b>
                        </p>
                    </label>
                    <textarea
                        name="message"
                        placeholder="Message"
                        style={styles.formItem}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <div style={styles.buttons}>
                        <button
                            className="site-button"
                            style={styles.button}
                            type="button"
                            disabled={!isFormValid || isLoading}
                            onMouseDown={submitForm}
                        >
                            {!isLoading ? 'Send Message' : <p className="loading">Sending</p>}
                        </button>
                        <div style={styles.formInfo}>
                            <p style={{ color: formMessageColor }}>
                                <b>
                                    <sub>
                                        {formMessage
                                            ? formMessage
                                            : 'Your email app will open with the message ready to send'}
                                    </sub>
                                </b>
                            </p>
                            <p>
                                <sub>
                                    {!isFormValid ? (
                                        <span><b style={styles.star}>*</b> = required</span>
                                    ) : '\xa0'}
                                </sub>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    form: { flexDirection: 'column', marginTop: 32 },
    formItem: { marginTop: 4, marginBottom: 16 },
    socialImage: { width: 36, height: 36 },
    buttons: { justifyContent: 'space-between', alignItems: 'center' },
    formInfo: {
        textAlign: 'right',
        flexDirection: 'column',
        alignItems: 'flex-end',
        paddingLeft: 24,
    },
    star: { paddingRight: 4, color: 'red' },
    button: { minWidth: 184, height: 32 },
    header: { alignItems: 'flex-end', justifyContent: 'space-between' },
    socials: { marginBottom: 16, justifyContent: 'flex-end' },
    social: {
        width: 4,
        height: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
};

export default Contact;
