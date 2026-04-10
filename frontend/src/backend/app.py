import os
import mimetypes
from flask import Flask, send_from_directory
from router import router  # Import các API
from flask_cors import CORS

# Ensure correct MIME types for static assets.
# Some Windows Python installs map .js to text/plain by default,
# which prevents browsers from executing the React bundle.
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')

build_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'build'))
static_dir = os.path.join(build_dir, 'static')

app = Flask(__name__, static_folder=static_dir, static_url_path='/static')
CORS(app)
app.register_blueprint(router)


# Serve React app for all client-side routes
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def index(path):
    if path != "":
        # First, try files under build/static
        static_path = os.path.join(app.static_folder, path)
        if os.path.exists(static_path):
            return app.send_static_file(path)

        # Then, try files at the top level of build (manifest, favicon, logo, etc.)
        build_path = os.path.join(build_dir, path)
        if os.path.exists(build_path):
            return send_from_directory(build_dir, path)

    return send_from_directory(build_dir, 'index.html')


if __name__ == "__main__":
    app.run(debug=True)


