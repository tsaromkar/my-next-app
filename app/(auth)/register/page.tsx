import styles from './register.module.scss';

const Register = () => {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Register</h1>
                <form className={styles.form}>
                    <div className={styles.inputContainer}>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" className={styles.input} />
                    </div>
                    <div className={styles.inputContainer}>
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" className={styles.input} />
                    </div>
                    <button type="submit" className={styles.button}>Register</button>
                </form>
                <p>Already have an account? <a href="/login" className={styles.link}>Login</a></p>
            </div>
        </div>
    )
}

export default Register