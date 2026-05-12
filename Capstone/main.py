from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)


@app.route('/', methods=['GET', 'POST'])
def signin():
    if request.method == 'POST':
        # Logic to handle login data
        user = request.form.get('username')
        print(f"Sign-in attempt by: {user}")
        return redirect(url_for('signin'))  # Refresh for now
    return render_template('signin.html')


@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        # Grab data from registration form
        first_name = request.form.get('first_name')
        email = request.form.get('email')
        print(f"New User: {first_name} ({email})")

        # Redirect back to sign in after successful register
        return redirect(url_for('signin'))
    return render_template('signup.html')


if __name__ == '__main__':
    app.run(debug=True)