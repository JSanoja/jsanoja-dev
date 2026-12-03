#!/bin/sh
set -e
echo "Cleaning public dir"
rm -rf public && mkdir public
echo "Installing dependencies"
cd client
npm ci
echo "Building and prerendering"
npm run build
echo "Copying build to public/"
cp -r dist/client/browser/. ../public/
echo "Ready to deploy public/ to jsanoja.dev"
