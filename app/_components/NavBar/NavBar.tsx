import Image from 'next/image';
import styles from './NavBar.module.scss';
import Link from 'next/link';

const NavBar = () => {
    const session = false;

    return (
        <div className={styles.navbar}>
            <Link href="/">
                <Image src="/next.svg" alt="logo" width={100} height={100} />
            </Link>
            <div className={styles.links}>
                {session && (
                    <>
                        <a href="/contacts">Contacts</a>
                        <Link href="/">Logout</Link>
                    </>
                )}
            </div>
        </div>
    )
}

export default NavBar