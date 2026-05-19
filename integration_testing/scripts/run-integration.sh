set -e
docker-compose up -d
echo 'Waiting for the Database to come up'
$(dirname "$0")/wait-for-it.sh localhost:5432
echo 'Database is ready'
npx prisma migrate dev --name init
npm run test
docker-compose down