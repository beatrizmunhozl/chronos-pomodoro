import styles from "./Heading.module.css";

type HeadingProps = {
	children: React.ReactNode;
};
/* Exemplo com um tipo de desestruturação
export function Heading(props: HeadingProps) {
	const classes = `${styles.heading} ${styles.purple}`;
	//desestruturação
	const {children} = props
	return <h1 className={classes}>{children}</h1>;
}
*/
// outra forma de desestruturação
export function Heading({ children }: HeadingProps) {
	const classes = `${styles.heading}`;

	return <h1 className={classes}>{children}</h1>;
}
