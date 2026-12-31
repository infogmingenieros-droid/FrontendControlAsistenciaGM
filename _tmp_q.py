from database import SessionLocal
from sqlalchemy import text
db=SessionLocal()
rows=db.execute(text("SELECT id,usuario_id,proyecto_id,inicio,fin,duracion_segundos FROM rastreador_tiempo WHERE proyecto_id=23 ORDER BY id DESC LIMIT 10")).fetchall()
print('count=',len(rows))
for r in rows:
    print(r)
db.close()
