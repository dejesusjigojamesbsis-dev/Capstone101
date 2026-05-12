<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>North Fairway Homes - Sign Up</title>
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
        }

        .card {
            background-color: var(--main-bg);
            border-radius: 40px;
            display: flex;
            width: 1250px;
            padding: 60px;
            box-shadow: 0 25px 60px rgba(0,0,0,0.4);
        }

        .form-side {
            flex: 1.4;
            padding-right: 50px;
        }

        .vertical-divider {
            width: 2px;
            background-color: var(--container-bg);
        }

        .logo-side {
            flex: 1.2;
            display: flex;
            justify-content: center;
            align-items: center;
            padding-left: 30px;
        }

        h2 {
            font-size: 38px;
            color: var(--primary-accent);
            margin: 0 0 35px 0;
            font-weight: 800;
        }

        .form-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px 30px;
        }

        .full-width {
            grid-column: span 2;
        }

        .input-group {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        label {
            font-weight: 700;
            font-size: 11px;
            letter-spacing: 1.2px;
            text-transform: uppercase;
        }

        input {
            background-color: var(--container-bg);
            border: none;
            padding: 14px 22px;
            border-radius: 50px;
            font-size: 15px;
        }

        .btn-submit {
            background-color: var(--primary-action);
            color: white;
            border: none;
            padding: 18px 60px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            margin-top: 25px;
        }

        .logo-img {
            width: 450px;
            height: auto;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="form-side">
            <h2>Sign Up</h2>
            <form action="/signup" method="POST" class="form-grid">
                <div class="input-group">
                    <label>First Name</label>
                    <input type="text" name="first_name" placeholder="e.g. John" required>
                </div>
                <div class="input-group">
                    <label>Last Name</label>
                    <input type="text" name="last_name" placeholder="e.g. Lapus" required>
                </div>
                <div class="input-group full-width">
                    <label>Email Address</label>
                    <input type="email" name="email" placeholder="e.g. john@your-domain.com" required>
                </div>
                <div class="input-group">
                    <label>Username</label>
                    <input type="text" name="username" placeholder="e.g. johnlapus67" required>
                </div>
                <div class="input-group">
                    <label>Phone Number</label>
                    <input type="text" name="phone" placeholder="+63 000 000 0000" required>
                </div>
                <div class="input-group">
                    <label>Password</label>
                    <input type="password" id="password" name="password" placeholder="••••••••" required>
                </div>
                <div class="input-group">
                    <label>Re-Type Password</label>
                    <input type="password" id="confirm_password" placeholder="••••••••" required>
                </div>
                <div class="full-width">
                    <button type="submit" class="btn-submit">Register Account</button>
                </div>
            </form>
        </div>
        <div class="vertical-divider"></div>
        <div class="logo-side">
            <img src="{{ url_for('static', filename='logo.png') }}" class="logo-img" alt="Logo">
        </div>
    </div>
    <script src="{{ url_for('static', filename='js/signup.js') }}"></script>
</body>
</html>