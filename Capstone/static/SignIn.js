<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>North Fairway Homes - Sign In</title>
    <style>
        :root {
            --primary-accent: #1B4332;
            --primary-action: #2D6A4F;
            --main-bg: #F4F9F4;
            --container-bg: #E2EBE2;
            --main-text: #2D312E;
        }

        body {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: var(--primary-accent);
            font-family: 'Inter', sans-serif;
            color: var(--main-text);
        }

        .card {
            background-color: var(--main-bg);
            border-radius: 40px;
            display: flex;
            width: 1150px;
            padding: 70px;
            box-shadow: 0 25px 60px rgba(0,0,0,0.4);
        }

        .form-side {
            flex: 1;
            padding-right: 60px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .vertical-divider {
            width: 2px;
            background-color: var(--container-bg);
            margin: 0 10px;
        }

        .logo-side {
            flex: 1.3;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding-left: 30px;
        }

        h2 {
            font-size: 42px;
            color: var(--primary-accent);
            margin: 0 0 45px 0;
            font-weight: 800;
        }

        .input-group {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 30px;
        }

        label {
            font-weight: 700;
            font-size: 11px;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            opacity: 0.7;
        }

        input {
            background-color: var(--container-bg);
            border: 2px solid transparent;
            padding: 18px 24px;
            border-radius: 50px;
            font-size: 16px;
            transition: 0.3s;
        }

        input:focus {
            outline: none;
            border-color: var(--primary-action);
            background-color: #fff;
        }

        .btn-submit {
            background-color: var(--primary-action);
            color: white;
            border: none;
            padding: 18px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            width: 100%;
        }

        .btn-outline {
            background: transparent;
            border: 2px solid var(--primary-accent);
            color: var(--primary-accent);
            padding: 12px 50px;
            border-radius: 50px;
            text-decoration: none;
            font-size: 15px;
            font-weight: 700;
            display: inline-block;
            margin-top: 15px;
        }

        .logo-img {
            width: 420px;
            height: auto;
            margin-bottom: 30px;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="form-side">
            <h2>Sign In</h2>
            <form action="/" method="POST">
                <div class="input-group">
                    <label>Username</label>
                    <input type="text" name="username" placeholder="Enter your username" required>
                </div>
                <div class="input-group">
                    <label>Password</label>
                    <input type="password" name="password" placeholder="Enter your password" required>
                </div>
                <button type="submit" class="btn-submit">Sign In</button>
            </form>
        </div>
        <div class="vertical-divider"></div>
        <div class="logo-side">
            <img src="{{ url_for('static', filename='logo.png') }}" class="logo-img" alt="Logo">
            <p>New to the community?</p>
            <a href="{{ url_for('signup') }}" class="btn-outline">Sign Up</a>
        </div>
    </div>
    <script src="{{ url_for('static', filename='js/signin.js') }}"></script>
</body>
</html>