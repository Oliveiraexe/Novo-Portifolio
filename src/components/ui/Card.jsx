
function Card() {

    return(
        <div className="card">

            <div className="card__img_container">
                <img src="./teste03.jpg" alt="" />
            </div>

            <div className="card__content">

                <div className="card__img_content__div">
                    <p className="card__title">Titulo</p>
                    <p className="card__desc">Descricao</p>
                </div>

                <p className="card__last_upd">Ultima atualização: 12/03/2025</p>

            </div>

        </div>

    )
}

export default Card