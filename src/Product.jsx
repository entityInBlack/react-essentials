export const Product = (props) => {
    return (
        <div>
            <h3>{props.title}</h3>
            <p>Price: ${props.price}</p>
            <p>In Stock : {props.inStock? "yes": "no"}</p>
            <p>categories: {props.categories.join(",")}</p>
        </div>
    );
};