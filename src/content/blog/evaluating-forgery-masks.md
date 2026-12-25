---
title: "How to evaluate a face forgery mask"
description: "Why pixel accuracy can hide a missed edit, and how intersection over union helps."
date: 2026-12-24
tags: [Computer vision, Evaluation]
---

Imagine an edited eyebrow in a full portrait. A model that labels every pixel as authentic would get most pixels right. It would also miss the entire edit.

## Measure the overlap

Intersection over union (IoU) asks how much of the area marked by either mask is shared by both. Use two sets of pixel coordinates, one for the prediction and one for the reference annotation.

```python
def mask_iou(predicted, reference):
    union = predicted | reference
    if not union:
        return None
    return len(predicted & reference) / len(union)
```

## Handle clean images separately

When both masks are empty, there is no region to measure. Here the function returns `None` so the caller can count those images separately. Report false alarms on clean images alongside overlap on edited images.

When comparing models, keep the binarization threshold and mask resolution fixed. Otherwise, a change in preprocessing can look like a change in model quality.
