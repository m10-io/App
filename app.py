from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask import Flask, render_template

app = Flask(__name__)

# Main Site Routes--------------------------------------------------------------------------------------


@app.route("/")
def index():
    return render_template("pages/index.html")


@app.route("/home")
def home():
    return render_template("pages/home.html")


@app.route("/client")
def client():
    return render_template("pages/client.html")


@app.route("/trader")
def trader():
    return render_template("pages/trader.html")


@app.route("/portfolio")
def portfolio():
    return render_template("pages/portfolio.html")


@app.route("/payments")
def payments():
    return render_template("pages/payments.html")


@app.route("/admin")
def admin():
    return render_template("pages/admin.html")


# Error handling  --------------------------------------------------------------------------------------

@app.errorhandler(404)
def not_found(e):
    return render_template("pages/404.html"), 404


# To View Disputes On the App--------------------------------------------------------------------------------------


@app.get("/disputes/new")
def dispute_new():  # <-- endpoint name used by url_for("dispute_new")
    return render_template("disputes/new.html")


@app.post("/disputes")
def dispute_create():
    # create dispute from form data
    # ...
    flash("Dispute created")
    return redirect(url_for("disputes_list"))


@app.get("/disputes/<int:dispute_id>")
def dispute_detail(dispute_id):
    # show/manage a single dispute
    return render_template("disputes/detail.html", dispute_id=dispute_id)


@app.post("/disputes/<int:dispute_id>/delete")
def dispute_delete(dispute_id):
    # delete dispute
    # ...
    flash("Dispute removed")
    return redirect(url_for("disputes_list"))


@app.get("/disputes")
def disputes_list():
    # render the page that shows your Disputes section
    return render_template("disputes/index.html")


# To Run The App --------------------------------------------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)
