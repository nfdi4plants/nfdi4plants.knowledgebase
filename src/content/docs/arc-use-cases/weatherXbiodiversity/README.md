---
title: README WeatherXBiodiversity
---

## Create file tree of ARC

```bash
GIT_LFS_SKIP_SMUDGE=1 git clone --filter=blob:none https://git.nfdi4plants.org/lifewatch-eric/WeatherXBiodiversity_Soroye2020.git soroyearc
tree -L 3 soroyearc --noreport | sed -E 's/│   /    /g; s/├── /- /; s/└── /- /; s/│/ /g; s/^    /  /; s/^    /  /' > soroye-filetree.txt
# rm -rf soroyearc
```


tree -L 3 soroyearc --noreport |
sed -E 's/│   /    /g; s/├── /- /; s/└── /- /; s/│/ /g' |
> soroye-filetree.txt