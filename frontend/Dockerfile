FROM zensical/zensical
ENV HOME=/tmp \
    PYTHONUNBUFFERED=1
COPY watch_and_build.py /usr/local/bin/watch_and_build.py
WORKDIR /docs
ENTRYPOINT ["python3", "/usr/local/bin/watch_and_build.py"]
