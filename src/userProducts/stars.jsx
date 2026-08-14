const Stars = ({rating}) => {
    return (
     <div className="stars">
     { [1, 2, 3, 4, 5].fill(0).map((_, index) => {
        return (
          <span key={index} className={index < rating ? "star filled" : "star"}>
         ★
       </span>
        )
     })}
     </div>
)
};

export default Stars;
