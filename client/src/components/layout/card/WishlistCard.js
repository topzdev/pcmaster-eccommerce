import React, { useState } from "react";
import { Link } from "react-router-dom";
import numeral from "numeral";
import ProductThumb from "../../utils/ProductThumb";
import { connect } from "react-redux";
import truncate from "cli-truncate";
import {
    addToCart,
    removeWishlist
} from "../../../controller/frontendController/frontendActions";
const WishlistCard = ({
    frontend: { wishlist },
    data,
    addToCart,
    removeWishlist
}) => {
    const { _id, img, name, price } = data;
    const onAddWishlist = () => {
        console.log(data);
        addToCart(data, 1);
        removeWishlist(_id);
    };
    return (
        <div className="card--wishlist">
            <div className="card--wishlist__img">
                <ProductThumb img={img} alt={name} />
            </div>
            <Link to="/" className="card--wishlist__title">
                {truncate(name, 80, { position: "end" })}
            </Link>

            <div className="card--wishlist__actions">
                <p className="card--wishlist__total ">
                    <span>₱</span> {numeral(price).format("0,0.00")}
                </p>

                <button className="btn btn--subcribe" onClick={onAddWishlist}>
                    Add to Cart
                </button>
            </div>
            <button
                className="card--wishlist__remove"
                onClick={() => removeWishlist(_id)}
            >
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};

const mapStateToProps = state => ({
    frontend: state.frontend
});

export default connect(mapStateToProps, { addToCart, removeWishlist })(
    WishlistCard
);
